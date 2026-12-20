const { query } = require('../config/postgres');

// Audit log middleware
const auditLog = (action, resourceType) => {
    return async (req, res, next) => {
        // Store original send function
        const originalSend = res.send;

        // Override send function to capture response
        res.send = function(data) {
            // Log the action
            logAudit({
                userId: req.user?._id?.toString() || null,
                action,
                resourceType,
                resourceId: req.params.id || req.params.jobId || req.params.applicationId || null,
                ipAddress: req.ip || req.connection.remoteAddress,
                userAgent: req.headers['user-agent'],
                requestMethod: req.method,
                requestPath: req.originalUrl,
                requestBody: sanitizeBody(req.body),
                responseStatus: res.statusCode,
                metadata: {
                    query: req.query,
                    params: req.params
                }
            }).catch(err => console.error('Audit log error:', err));

            // Call original send
            originalSend.call(this, data);
        };

        next();
    };
};

// Log audit entry to PostgreSQL
const logAudit = async (data) => {
    try {
        const sql = `
            INSERT INTO audit_logs (
                user_id, action, resource_type, resource_id,
                ip_address, user_agent, request_method, request_path,
                request_body, response_status, metadata
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
        `;

        await query(sql, [
            data.userId,
            data.action,
            data.resourceType,
            data.resourceId,
            data.ipAddress,
            data.userAgent,
            data.requestMethod,
            data.requestPath,
            JSON.stringify(data.requestBody),
            data.responseStatus,
            JSON.stringify(data.metadata)
        ]);
    } catch (error) {
        console.error('Failed to log audit:', error);
    }
};

// Sanitize sensitive data from request body
const sanitizeBody = (body) => {
    if (!body) return null;

    const sanitized = { ...body };
    const sensitiveFields = ['password', 'confirmPassword', 'aadhaarNumber', 'otp'];

    sensitiveFields.forEach(field => {
        if (sanitized[field]) {
            sanitized[field] = '[REDACTED]';
        }
    });

    return sanitized;
};

// Get audit logs (admin only)
const getAuditLogs = async (req, res, next) => {
    try {
        const { 
            userId, 
            action, 
            resourceType,
            startDate,
            endDate,
            page = 1,
            limit = 50
        } = req.query;

        let sql = 'SELECT * FROM audit_logs WHERE 1=1';
        const params = [];
        let paramCount = 1;

        if (userId) {
            sql += ` AND user_id = $${paramCount}`;
            params.push(userId);
            paramCount++;
        }

        if (action) {
            sql += ` AND action = $${paramCount}`;
            params.push(action);
            paramCount++;
        }

        if (resourceType) {
            sql += ` AND resource_type = $${paramCount}`;
            params.push(resourceType);
            paramCount++;
        }

        if (startDate) {
            sql += ` AND created_at >= $${paramCount}`;
            params.push(startDate);
            paramCount++;
        }

        if (endDate) {
            sql += ` AND created_at <= $${paramCount}`;
            params.push(endDate);
            paramCount++;
        }

        sql += ` ORDER BY created_at DESC LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
        params.push(limit, (page - 1) * limit);

        const result = await query(sql, params);

        // Get total count
        const countSql = 'SELECT COUNT(*) FROM audit_logs WHERE 1=1';
        const countResult = await query(countSql);

        res.status(200).json({
            status: 'success',
            data: {
                logs: result.rows,
                totalPages: Math.ceil(countResult.rows[0].count / limit),
                currentPage: parseInt(page),
                total: parseInt(countResult.rows[0].count)
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    auditLog,
    logAudit,
    getAuditLogs
};

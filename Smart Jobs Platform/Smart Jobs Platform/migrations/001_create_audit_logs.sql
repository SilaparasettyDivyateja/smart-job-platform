-- Audit Logs Table for Compliance
CREATE TABLE IF NOT EXISTS audit_logs (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(50),
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(50) NOT NULL,
    resource_id VARCHAR(50),
    ip_address INET,
    user_agent TEXT,
    request_method VARCHAR(10),
    request_path TEXT,
    request_body JSONB,
    response_status INTEGER,
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at DESC);
CREATE INDEX idx_audit_logs_resource ON audit_logs(resource_type, resource_id);

-- Comments
COMMENT ON TABLE audit_logs IS 'Audit trail for all critical actions in the system';
COMMENT ON COLUMN audit_logs.user_id IS 'MongoDB User ID reference';
COMMENT ON COLUMN audit_logs.action IS 'Action performed (e.g., CREATE_USER, UPDATE_JOB)';
COMMENT ON COLUMN audit_logs.resource_type IS 'Type of resource (USER, JOB, APPLICATION, ASSESSMENT)';
COMMENT ON COLUMN audit_logs.metadata IS 'Additional context data in JSON format';

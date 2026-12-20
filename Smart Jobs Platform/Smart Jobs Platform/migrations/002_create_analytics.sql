-- User Analytics Table
CREATE TABLE IF NOT EXISTS user_analytics (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(50) UNIQUE NOT NULL,
    total_applications INTEGER DEFAULT 0,
    total_assessments INTEGER DEFAULT 0,
    assessments_passed INTEGER DEFAULT 0,
    assessments_failed INTEGER DEFAULT 0,
    average_score DECIMAL(5,2) DEFAULT 0,
    total_time_spent INTEGER DEFAULT 0,
    last_activity TIMESTAMP,
    profile_views INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Job Analytics Table
CREATE TABLE IF NOT EXISTS job_analytics (
    id SERIAL PRIMARY KEY,
    job_id VARCHAR(50) UNIQUE NOT NULL,
    views_count INTEGER DEFAULT 0,
    applications_count INTEGER DEFAULT 0,
    assessments_completed INTEGER DEFAULT 0,
    average_assessment_score DECIMAL(5,2) DEFAULT 0,
    shortlisted_count INTEGER DEFAULT 0,
    hired_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Assessment Analytics Table
CREATE TABLE IF NOT EXISTS assessment_analytics (
    id SERIAL PRIMARY KEY,
    assessment_id VARCHAR(50) UNIQUE NOT NULL,
    total_attempts INTEGER DEFAULT 0,
    completed_attempts INTEGER DEFAULT 0,
    average_score DECIMAL(5,2) DEFAULT 0,
    average_time_taken INTEGER DEFAULT 0,
    pass_rate DECIMAL(5,2) DEFAULT 0,
    question_stats JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Recruiter Analytics Table
CREATE TABLE IF NOT EXISTS recruiter_analytics (
    id SERIAL PRIMARY KEY,
    recruiter_id VARCHAR(50) UNIQUE NOT NULL,
    total_jobs_posted INTEGER DEFAULT 0,
    active_jobs INTEGER DEFAULT 0,
    total_applications INTEGER DEFAULT 0,
    shortlisted_candidates INTEGER DEFAULT 0,
    interviews_scheduled INTEGER DEFAULT 0,
    hires_made INTEGER DEFAULT 0,
    average_time_to_hire INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- System Metrics Table
CREATE TABLE IF NOT EXISTS system_metrics (
    id SERIAL PRIMARY KEY,
    metric_name VARCHAR(100) NOT NULL,
    metric_value DECIMAL(10,2) NOT NULL,
    metric_type VARCHAR(50),
    tags JSONB,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_user_analytics_user_id ON user_analytics(user_id);
CREATE INDEX idx_job_analytics_job_id ON job_analytics(job_id);
CREATE INDEX idx_assessment_analytics_id ON assessment_analytics(assessment_id);
CREATE INDEX idx_recruiter_analytics_id ON recruiter_analytics(recruiter_id);
CREATE INDEX idx_system_metrics_name ON system_metrics(metric_name, recorded_at DESC);

-- Update timestamp trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply triggers
CREATE TRIGGER update_user_analytics_updated_at BEFORE UPDATE ON user_analytics
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_job_analytics_updated_at BEFORE UPDATE ON job_analytics
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_assessment_analytics_updated_at BEFORE UPDATE ON assessment_analytics
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_recruiter_analytics_updated_at BEFORE UPDATE ON recruiter_analytics
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

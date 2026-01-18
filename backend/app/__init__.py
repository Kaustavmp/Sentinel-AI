from flask import Flask
from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    CORS(app)
    
    # Register blueprints
    from app.routes import threat_bp, analytics_bp, agent_bp
    app.register_blueprint(threat_bp)
    app.register_blueprint(analytics_bp)
    app.register_blueprint(agent_bp)
    
    return app

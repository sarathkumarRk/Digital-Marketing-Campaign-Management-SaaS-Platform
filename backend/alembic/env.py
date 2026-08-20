from logging.config import fileConfig

from sqlalchemy import engine_from_config
from sqlalchemy import pool

from alembic import context


# ==========================================================
# IMPORT CONFIG
# ==========================================================

from app.config import settings


# ==========================================================
# IMPORT DATABASE BASE
# ==========================================================

from app.database import Base


# ==========================================================
# IMPORT ALL MODELS
# ==========================================================

from app.models.organization import Organization
from app.models.user import User
from app.models.client import Client
from app.models.campaign import Campaign
from app.models.social_account import SocialAccount
from app.models.social_post import SocialPost
from app.models.campaign_approval import CampaignApproval
from app.models.campaign_metric import CampaignMetric
from app.models.subscription import Subscription


# ==========================================================
# ALEMBIC CONFIG
# ==========================================================

config = context.config


# ==========================================================
# DATABASE URL
# ==========================================================

config.set_main_option(

    "sqlalchemy.url",

    settings.DATABASE_URL

)


# ==========================================================
# LOGGING
# ==========================================================

if config.config_file_name is not None:

    fileConfig(

        config.config_file_name

    )


# ==========================================================
# METADATA
# ==========================================================

target_metadata = Base.metadata


# ==========================================================
# OFFLINE MIGRATION
# ==========================================================

def run_migrations_offline():

    url = config.get_main_option(
        "sqlalchemy.url"
    )


    context.configure(

        url=url,

        target_metadata=target_metadata,

        literal_binds=True,

        dialect_opts={

            "paramstyle": "named"

        }

    )


    with context.begin_transaction():

        context.run_migrations()


# ==========================================================
# ONLINE MIGRATION
# ==========================================================

def run_migrations_online():

    connectable = engine_from_config(

        config.get_section(
            config.config_ini_section
        ),

        prefix="sqlalchemy.",

        poolclass=pool.NullPool

    )


    with connectable.connect() as connection:

        context.configure(

            connection=connection,

            target_metadata=target_metadata

        )


        with context.begin_transaction():

            context.run_migrations()


# ==========================================================
# RUN
# ==========================================================

if context.is_offline_mode():

    run_migrations_offline()

else:

    run_migrations_online()

import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

from app.config import settings


def send_email(
    to_email,
    subject,
    content
):
    message = MIMEMultipart("alternative")
    
    message["From"] = settings.EMAIL_FROM
    message["To"] = to_email
    message["Subject"] = subject

    html_content = MIMEText(
        content,
        "html"
    )

    message.attach(html_content)

    with smtplib.SMTP(
        settings.SMTP_HOST,
        settings.SMTP_PORT
    ) as server:

        server.starttls()

        server.login(
            settings.SMTP_USERNAME,
            settings.SMTP_PASSWORD
        )

        server.sendmail(
            settings.EMAIL_FROM,
            to_email,
            message.as_string()
        )

    return True


# Client Invitation

def send_client_invitation(
    to_email,
    organization_name
):
    return send_email(
        to_email,
        "Client Invitation",
        f"""
        <h2>Client Invitation</h2>

        <p>
            You have been invited to join
            <strong>{organization_name}</strong>.
        </p>
        """
    )


# Campaign Creation

def send_campaign_creation(
    to_email,
    campaign_name
):
    return send_email(
        to_email,
        "Campaign Created",
        f"""
        <h2>Campaign Created</h2>

        <p>
            A new campaign
            <strong>{campaign_name}</strong>
            has been created.
        </p>
        """
    )


# Campaign Approval Request

def send_campaign_approval_request(
    to_email,
    campaign_name
):
    return send_email(
        to_email,
        "Campaign Approval Request",
        f"""
        <h2>Campaign Approval Required</h2>

        <p>
            Please review the campaign:
            <strong>{campaign_name}</strong>
        </p>
        """
    )


# Campaign Approved

def send_campaign_approved(
    to_email,
    campaign_name
):
    return send_email(
        to_email,
        "Campaign Approved",
        f"""
        <h2>Campaign Approved</h2>

        <p>
            The campaign
            <strong>{campaign_name}</strong>
            has been approved.
        </p>
        """
    )


# Campaign Rejected

def send_campaign_rejected(
    to_email,
    campaign_name,
    comments
):
    return send_email(
        to_email,
        "Campaign Rejected",
        f"""
        <h2>Campaign Rejected</h2>

        <p>
            Campaign:
            <strong>{campaign_name}</strong>
        </p>

        <p>
            Comments:
            {comments}
        </p>
        """
    )


# Scheduled Post Reminder

def send_scheduled_post_reminder(
    to_email,
    campaign_name
):
    return send_email(
        to_email,
        "Scheduled Post Reminder",
        f"""
        <h2>Scheduled Post Reminder</h2>

        <p>
            A post for
            <strong>{campaign_name}</strong>
            is scheduled for publishing.
        </p>
        """
    )


# Post Publishing Failure

def send_post_publishing_failure(
    to_email,
    campaign_name
):
    return send_email(
        to_email,
        "Post Publishing Failed",
        f"""
        <h2>Post Publishing Failed</h2>

        <p>
            Publishing failed for campaign:
            <strong>{campaign_name}</strong>
        </p>
        """
    )


# Payment Confirmation

def send_payment_confirmation(
    to_email,
    plan
):
    return send_email(
        to_email,
        "Payment Confirmation",
        f"""
        <h2>Payment Successful</h2>

        <p>
            Your
            <strong>{plan}</strong>
            subscription payment was successful.
        </p>
        """
    )


# Subscription Cancellation

def send_subscription_cancellation(
    to_email
):
    return send_email(
        to_email,
        "Subscription Cancelled",
        """
        <h2>Subscription Cancelled</h2>

        <p>
            Your subscription has been cancelled.
        </p>
        """
    )


# Subscription Expiry

def send_subscription_expiry(
    to_email
):
    return send_email(
        to_email,
        "Subscription Expired",
        """
        <h2>Subscription Expired</h2>

        <p>
            Your subscription has expired.
            Please renew your subscription to
            continue using premium features.
        </p>
        """
    )
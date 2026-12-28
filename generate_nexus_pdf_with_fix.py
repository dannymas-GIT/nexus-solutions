import asyncio
import logging
import sys
from datetime import datetime
from pathlib import Path

# Add the backend directory to the Python path
sys.path.insert(0, str(Path(__file__).parent / "backend"))

from app.services.document import get_document_service
from app.services.storage import get_storage_service
from app.services.storage.onedrive import OneDriveStorageService

logger = logging.getLogger(__name__)


async def generate_nexus_pdf():
    """Generate a PDF document for the Nexus Solutions business concept."""
    
    # Get the PDF document service
    document_service = get_document_service('pdf')
    
    # Get the storage service and ensure the root folder exists
    storage_service = get_storage_service()
    
    # If it's an OneDrive storage service, ensure the root folder exists
    if isinstance(storage_service, OneDriveStorageService):
        print("Ensuring OneDrive root folder exists...")
        await storage_service._ensure_root_folder_exists()
    
    # Define template data
    data = {
        "business_name": "Nexus Solutions",
        "current_date": datetime.now().strftime("%B %d, %Y"),
        "unique_value_proposition": "AI-powered data insights and recommendations",
        
        # Financial projections
        "year1_revenue": "$2.5M",
        "year3_revenue": "$12M",
        "year5_revenue": "$30M",
        "year1_customers": "25",
        "year3_customers": "150",
        "year5_customers": "400",
        "year1_team_size": "15",
        "year3_team_size": "60",
        "year5_team_size": "120",
        "initial_investment": "$1.2M",
        "breakeven_timeline": "18 months",
        
        # Scaling strategy
        "scaling_dev_team": "Full-stack, data engineering, ML specialists",
        "scaling_ops_team": "DevOps, support, system administrators",
        "scaling_sales_team": "Industry-specific sales specialists and solution architects",
        
        # Go-to-market
        "mvp_timeline": "6 months",
        "funding_strategy": "Seed round followed by Series A in 18 months",
        
        # Contact information
        "contact_name": "Alex Johnson",
        "contact_email": "alex@nexussolutions.com",
        "contact_phone": "555-123-4567"
    }
    
    # Create output directory if it doesn't exist
    output_dir = Path("output")
    output_dir.mkdir(exist_ok=True)
    
    # Define output path for the PDF
    output_path = "output/nexus_solutions_overview.pdf"
    
    print("Generating Nexus solutions PDF...")
    try:
        # Generate the document
        result = await document_service.generate_document(
            template_name="nexus_solutions",
            data=data,
            output_path=output_path
        )
        print(f"PDF generated successfully: {result}")
        
        # Upload to OneDrive
        onedrive_path = f"documents/nexus_solutions_overview_{datetime.now().strftime('%Y%m%d')}.pdf"
        
        print(f"Uploading to OneDrive at path: {onedrive_path}")
        file_url = await storage_service.upload_file(result, onedrive_path)
        print("PDF uploaded successfully!")
        print(f"Access URL: {file_url}")
        
        return file_url
    except Exception as e:
        print(f"Error generating PDF: {e}")
        import traceback
        traceback.print_exc()
        logger.exception("Error generating PDF")
        return None

if __name__ == "__main__":
    asyncio.run(generate_nexus_pdf()) 
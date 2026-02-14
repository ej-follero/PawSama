# PawSama User Guide

Welcome to PawSama! This guide will help you navigate the platform and reunite with your missing pet or help reunite a found pet with their family.

---

## 📋 Table of Contents

1. [Getting Started](#getting-started)
2. [Reporting a Missing Pet](#reporting-a-missing-pet)
3. [Reporting a Found Pet](#reporting-a-found-pet)
4. [Using Your Dashboard](#using-your-dashboard)
5. [Managing Matches](#managing-matches)
6. [Setting Up Alerts](#setting-up-alerts)
7. [Searching for Pets](#searching-for-pets)
8. [Viewing Pet Profiles](#viewing-pet-profiles)
9. [Claiming and Reuniting](#claiming-and-reuniting)
10. [Tips and Best Practices](#tips-and-best-practices)
11. [Troubleshooting](#troubleshooting)

---

## Getting Started

### Creating an Account

1. **Visit the Homepage**
   - Go to the PawSama homepage
   - Click "Get Started Now" or "Sign up"

2. **Register as a Pet Parent**
   - Navigate to `/register-petparent`
   - Enter your phone number (Philippine format: +63XXXXXXXXXX or 09XXXXXXXXX)
   - You'll receive a 6-digit verification code via SMS
   - Enter the code to verify your account
   - Complete your profile information

### Logging In

1. **Phone Number Login**
   - Go to `/login-phone`
   - Enter your Philippine phone number
   - Click "Send Verification Code"
   - Enter the 6-digit code you receive via SMS
   - Click "Verify & Sign In"

2. **Resending Codes**
   - If you didn't receive a code, click "Resend Code"
   - Wait a few seconds before requesting a new code
   - Check your SMS inbox

**Note:** Your phone number must be in Philippine format (+63XXXXXXXXXX or 09XXXXXXXXX)

---

## Reporting a Missing Pet

### Step-by-Step Guide

1. **Access the Report Form**
   - From the homepage, click "Find My Pet NOW" or "Report Missing Pet"
   - Or go to `/report-missing`
   - **You must be logged in** to report a missing pet

2. **Fill Out Pet Information**
   - **Pet Name**: Enter your pet's name
   - **Pet Type**: Select dog, cat, or other
   - **Breed**: Choose from the dropdown or type if not listed
   - **Color**: Describe the primary color(s)
   - **Size**: Select small, medium, or large
   - **Age**: Enter approximate age in years (optional)
   - **Gender**: Select male, female, or unknown (optional)
   - **Microchip Number**: If your pet has a microchip (optional but highly recommended)

3. **Add Photos**
   - **Upload at least one clear photo** of your pet
   - Multiple photos are recommended (showing different angles)
   - Best photos include:
     - Full body shots
     - Face close-ups
     - Distinctive markings or features
   - Maximum file size: 10MB per photo
   - Supported formats: JPG, PNG, WebP

4. **Describe Your Pet**
   - **Special Markings**: Describe unique features (scars, spots, collar, etc.)
   - **Description**: Add any additional details that might help identify your pet

5. **Set Location Details**
   - **Last Seen Address**: Enter the exact address where your pet was last seen
   - **Region**: Select from the 17 regions of the Philippines
   - **Province**: Select your province
   - **City/Municipality**: Select your city
   - **Barangay**: Select your barangay (optional but recommended)
   - The map will automatically update with your location
   - **Alert Radius**: Set how far you want to receive alerts (default: 50km)

6. **Veterinary Clinic** (Optional)
   - If your pet was last seen near a vet clinic, select it from the directory
   - This helps with location accuracy

7. **Submit Your Report**
   - Review all information carefully
   - Click "Report Missing Pet"
   - Your report will be live immediately
   - You'll receive a confirmation message

### After Reporting

- Your pet will appear on the live map
- AI matching will start immediately
- You'll receive alerts when potential matches are found
- You can view your pet in "My Missing Pets" dashboard

**Important:** You can report up to 3 pets per day. Reports are automatically deleted after 30 days if not claimed.

---

## Reporting a Found Pet

### Step-by-Step Guide

1. **Access the Found Pet Form**
   - From the homepage, click "I Found a Pet"
   - Or go to `/found-pet`
   - **You don't need to be logged in** to report a found pet

2. **Fill Out Pet Information**
   - **Pet Type**: Select dog, cat, or other
   - **Breed**: Choose from dropdown or describe if unknown
   - **Color**: Describe the primary color(s)
   - **Size**: Select small, medium, or large
   - **Age**: Estimate if possible (optional)
   - **Gender**: Select if identifiable (optional)
   - **Microchip Number**: If you can scan/check for a microchip (optional)

3. **Add Photos**
   - **Upload clear photos** of the found pet
   - Take photos from different angles
   - Include any distinctive features
   - Maximum file size: 10MB per photo

4. **Describe the Pet**
   - **Special Markings**: Note any unique features
   - **Description**: Describe the pet's condition, behavior, etc.
   - **Where Found**: Describe the exact location and circumstances

5. **Set Location**
   - **Found At Address**: Enter where you found the pet
   - **Region, Province, City, Barangay**: Select from dropdowns
   - Verify the location on the map

6. **Submit Report**
   - Click "Report Found Pet"
   - The system will automatically match with missing pet reports
   - If a match is found, the pet owner will be notified

### After Reporting a Found Pet

- The found pet will appear in search results
- AI matching will compare with missing pet reports
- If you're logged in, you can track your report in the dashboard
- Pet owners with matching pets will be notified

---

## Using Your Dashboard

### Accessing Your Dashboard

1. **Login Required**
   - You must be logged in to access the dashboard
   - Go to `/dashboard` after logging in

2. **Dashboard Sections**
   - **My Missing Pets**: View all your reported missing pets
   - **Potential Matches**: See AI-generated matches for your pets
   - **Alerts**: Manage your notification settings

### My Missing Pets (`/dashboard/pets`)

**Viewing Your Pets:**
- See all your reported missing pets in one place
- Each card shows:
  - Pet photo
  - Pet name
  - Current status (MISSING, FOUND, REUNITED)
  - Location (city, province)
  - Date reported
  - "View Details" button

**Actions Available:**
- **View Details**: Click to see full pet profile
- **Report New Pet**: Click "Report Missing Pet" button
- **Status Updates**: Status automatically updates when matches are found

**Pet Statuses:**
- **MISSING**: Still searching
- **FOUND**: Potential match found
- **REUNITED**: Successfully reunited with owner

---

## Managing Matches

### Viewing Potential Matches (`/dashboard/matches`)

1. **Access Matches**
   - Go to `/dashboard/matches`
   - Or click "Matches" in the dashboard navigation

2. **Understanding Match Scores**
   - Matches are displayed with a percentage score (0-100%)
   - Higher scores indicate stronger matches
   - Scores are based on:
     - Breed similarity
     - Color matching
     - Size comparison
     - Location proximity
     - Microchip verification (if available)

3. **Match Information**
   Each match card shows:
   - Match score percentage
   - Your pet's photo and details
   - Matched pet's photo and details
   - Match reason (why it was matched)
   - Location information

4. **Actions on Matches**
   - **View Details**: Click to see full profile of the matched pet
   - **Accept Match**: Confirm this is your pet
   - **Reject Match**: Dismiss if not your pet

### Accepting a Match

1. **Review the Match**
   - Carefully compare photos and details
   - Check the match reason
   - Verify location makes sense

2. **Accept the Match**
   - Click "Accept Match"
   - You'll be guided through the verification process
   - Provide proof of ownership (photos, vet records, etc.)

3. **Verification Process**
   - Both parties verify each other
   - Secure communication is established
   - One-time claim token is generated

4. **Reuniting**
   - Arrange a safe meeting location
   - Complete mutual verification
   - Mark as reunited

---

## Setting Up Alerts

### Alert Settings (`/dashboard/alerts`)

1. **Access Alert Settings**
   - Go to `/dashboard/alerts`
   - Or click "Alerts" in the dashboard

2. **Alert Types**
   - **Email Alerts**: Receive notifications via email
   - **SMS Alerts**: Receive text messages (requires verified phone)
   - **Push Notifications**: Browser/app notifications

3. **Configure Alert Radius**
   - Set how far you want to receive alerts
   - Default: 50km from last seen location
   - Adjust based on how far your pet might travel

4. **Alert Triggers**
   You'll receive alerts when:
   - A potential match is found
   - A new sighting is reported near your pet's last location
   - Someone reports finding a pet matching your pet's description

5. **Managing Alerts**
   - Enable/disable specific alert types
   - Adjust radius for each pet
   - View alert history

---

## Searching for Pets

### Using the Search Feature

1. **Homepage Search**
   - Scroll to the search section on the homepage
   - Use the search form to find pets

2. **Search Filters**
   - **Pet Type**: Dog, cat, or other
   - **Breed**: Select from dropdown
   - **Color**: Enter color description
   - **Location**: Select region, province, city
   - **Status**: Missing or Found

3. **Search Results**
   - Results show matching pets
   - Click on any pet to view full profile
   - Use filters to narrow down results

### Using the Live Map

1. **Viewing the Map**
   - Scroll to "Missing Pets Near You" on homepage
   - Map shows all missing pets in your area
   - Zoom in/out to see different areas

2. **Map Features**
   - **Pet Markers**: Click markers to see pet info
   - **Location Details**: See last seen addresses
   - **Filter by Distance**: Adjust radius slider

3. **Interacting with Map**
   - Click markers for quick preview
   - Click "View Details" to see full profile
   - Use search to find specific areas

---

## Viewing Pet Profiles

### Pet Profile Page (`/pet/[id]`)

1. **Accessing Profiles**
   - Click on any pet from search results
   - Click "View Details" from dashboard
   - Click pet markers on the map

2. **Profile Information**
   - **Photo Gallery**: Multiple photos if available
   - **Pet Details**: Breed, color, size, age, gender
   - **Special Markings**: Unique identifying features
   - **Description**: Additional information
   - **Microchip Number**: If available

3. **Location Information**
   - **Last Seen Address**: Exact location
   - **Barangay, City, Province**: Full address
   - **Alert Radius**: How far alerts are sent

4. **Recent Sightings**
   - See reported sightings of this pet
   - Includes photos, location, and timestamps
   - Helps track pet movement

5. **Actions Available**
   - **"I Found This Pet"**: If you think you found this pet
   - **Report Sighting**: Report seeing this pet
   - **Share**: Share profile with others

---

## Claiming and Reuniting

### If You Found a Pet

1. **Identify the Pet**
   - Compare photos carefully
   - Check breed, color, size match
   - Verify special markings
   - Check microchip number if available

2. **Click "I Found This Pet"**
   - On the pet's profile page
   - This initiates the secure claim process

3. **Verification Process**
   - Provide your contact information
   - Upload photos of the pet you found
   - Answer verification questions
   - Wait for owner confirmation

4. **Mutual Verification**
   - Both parties verify each other
   - Owner provides proof of ownership
   - You provide proof you have the pet
   - Secure communication channel is established

5. **Reuniting**
   - Arrange safe meeting location
   - Complete verification
   - Reunite pet with owner
   - Mark as reunited in the system

### If Your Pet Was Found

1. **Receive Alert**
   - You'll get an alert when someone reports finding your pet
   - Check your dashboard for matches

2. **Review the Match**
   - Compare photos and details
   - Verify it's your pet

3. **Accept the Match**
   - Click "Accept Match"
   - Provide proof of ownership:
     - Additional photos
     - Vet records
     - Microchip documentation
     - Other identifying information

4. **Contact the Finder**
   - Use secure communication channel
   - Verify they have your pet
   - Arrange meeting location

5. **Reunite**
   - Meet in a safe, public location
   - Complete verification
   - Reunite with your pet
   - Update status to "REUNITED"

---

## Tips and Best Practices

### For Pet Owners

1. **Before Your Pet Goes Missing**
   - **Microchip Your Pet**: This is the most reliable identification
   - **Take Clear Photos**: Store multiple photos showing different angles
   - **Keep Records**: Save vet records, adoption papers, etc.
   - **Update Information**: Keep your contact info current

2. **When Reporting Missing**
   - **Act Quickly**: Report immediately after your pet goes missing
   - **Be Accurate**: Provide accurate location and description
   - **Multiple Photos**: Upload several clear photos
   - **Detailed Description**: Include all unique features
   - **Check Regularly**: Monitor your dashboard daily

3. **After Reporting**
   - **Share Widely**: Share your pet's profile on social media
   - **Check Sightings**: Review all reported sightings
   - **Respond Quickly**: Respond to matches and messages promptly
   - **Update Status**: Keep your pet's status updated

### For Finders

1. **When You Find a Pet**
   - **Report Immediately**: Don't wait to report
   - **Take Photos**: Capture clear photos from multiple angles
   - **Note Location**: Record exact location where found
   - **Check for Microchip**: If possible, check for microchip
   - **Keep Pet Safe**: If safe, keep pet until owner is found

2. **Reporting Found Pet**
   - **Accurate Description**: Describe the pet accurately
   - **Clear Photos**: Upload the best photos possible
   - **Location Details**: Provide exact location
   - **Pet Condition**: Note if pet appears injured or distressed

3. **During Verification**
   - **Verify Owner**: Make sure the person claiming is the real owner
   - **Safe Meeting**: Meet in a public, safe location
   - **Bring Proof**: If claiming, bring proof of ownership

### General Tips

1. **Privacy and Security**
   - Never share personal information publicly
   - Use the platform's secure communication
   - Meet in safe, public locations
   - Trust your instincts

2. **Best Practices**
   - Be respectful and patient
   - Respond to messages promptly
   - Provide accurate information
   - Update status when reunited

3. **Using the Platform**
   - Check your dashboard regularly
   - Enable all alert types for best coverage
   - Use search filters effectively
   - Share profiles on social media

---

## Troubleshooting

### Login Issues

**Problem: Not receiving SMS code**
- Check your phone number format (+63XXXXXXXXXX)
- Wait a few minutes and try "Resend Code"
- Check your SMS inbox and spam folder
- Verify your phone can receive SMS
- Contact support if problem persists

**Problem: Invalid verification code**
- Make sure you enter all 6 digits
- Codes expire after a few minutes
- Request a new code if expired
- Check for typos

### Reporting Issues

**Problem: Can't upload photos**
- Check file size (max 10MB)
- Use supported formats (JPG, PNG, WebP)
- Try a different photo
- Check your internet connection

**Problem: Location not found**
- Make sure you select Region, Province, and City
- Try typing the address differently
- Use the map to verify location
- Contact support if location is missing

### Match Issues

**Problem: Not receiving match alerts**
- Check your alert settings in dashboard
- Verify your phone/email is correct
- Check spam/junk folders
- Ensure alert radius is set appropriately

**Problem: Match seems incorrect**
- Review match details carefully
- Check match reason provided
- Reject match if not your pet
- Report incorrect matches to support

### General Issues

**Problem: Can't find my pet's report**
- Check you're logged into the correct account
- Go to "My Missing Pets" dashboard
- Check if report was deleted (30-day limit)
- Contact support for assistance

**Problem: Page not loading**
- Refresh the page
- Clear browser cache
- Try a different browser
- Check your internet connection

### Map and Location Issues

**Problem: Google Maps error - "BillingNotEnabledMapError"**
- This error occurs when Google Maps billing is not enabled
- **For Developers**: Enable billing in Google Cloud Console:
  1. Go to [Google Cloud Console](https://console.cloud.google.com/)
  2. Select your project
  3. Navigate to "APIs & Services" > "Billing"
  4. Link a billing account to your project
  5. Ensure "Maps JavaScript API" and "Geocoding API" are enabled
  6. Wait a few minutes for changes to take effect
- **For Users**: Contact support if you see this error - the map will show a fallback list view instead
- Note: Google Maps offers $200 free credit per month, which covers most small to medium usage

**Problem: Map not loading or showing error**
- Check your internet connection
- The app will show a list view as fallback if the map fails
- Try refreshing the page
- Contact support if the issue persists

---

## Getting Help

### Support Resources

- **Email**: support@pawsama.ph
- **Dashboard**: Check your dashboard for updates
- **FAQ**: Visit the homepage for common questions

### Emergency Situations

If you find an injured pet or emergency situation:
1. Contact local animal control or veterinary clinic
2. Report on PawSama after ensuring pet is safe
3. Include emergency status in your report

---

## Privacy and Safety

### Your Privacy

- Phone numbers are kept private
- Personal information is protected
- Secure verification process
- No public display of contact info

### Safety Tips

- **Meeting Safely**: Always meet in public places
- **Bring a Friend**: Don't meet alone if possible
- **Verify Identity**: Confirm ownership before meeting
- **Trust Your Instincts**: If something feels wrong, don't proceed
- **Report Issues**: Report suspicious activity to support

---

## Mobile App Features

PawSama is a Progressive Web App (PWA), which means:

1. **Install on Your Phone**
   - Visit the website on your mobile browser
   - Look for "Add to Home Screen" prompt
   - Install for app-like experience

2. **Offline Support**
   - View previously loaded pages offline
   - Search cached results
   - Access your dashboard

3. **Push Notifications**
   - Enable push notifications in browser
   - Receive instant alerts
   - Stay updated on matches

---

## Quick Reference

### Important Limits

- **Reports per day**: 3 missing pet reports per user
- **Auto-delete**: Unclaimed reports deleted after 30 days
- **Photo size**: Maximum 10MB per photo
- **Alert radius**: Default 50km, adjustable

### Key URLs

- Homepage: `/`
- Report Missing: `/report-missing`
- Report Found: `/found-pet`
- Login: `/login-phone`
- Register: `/register-petparent`
- Dashboard: `/dashboard`
- My Pets: `/dashboard/pets`
- Matches: `/dashboard/matches`
- Alerts: `/dashboard/alerts`

### Status Meanings

- **MISSING**: Pet is still missing, actively searching
- **FOUND**: Potential match found, verification in progress
- **REUNITED**: Successfully reunited with owner
- **ADOPTED**: Pet was adopted (for found pets without owners)

---

**Thank you for using PawSama! Together, we can reunite pets with their families across the Philippines.**

---

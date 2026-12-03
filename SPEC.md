# InternCheck

**One-line pitch:**
Helps Arun, a first-year student, check if an internship offer is a scam or real and evaluate its career value.

## 1. The person and the problem

**Person:**
Arun, a first-year student.

**Pain:**
He received a suspicious internship offer through Gmail, faced continuous follow-ups, and was asked to pay ₹4,000 (or ₹2,000 urgently on a call).

## 2. When and where they use it

On his phone, when he gets an internship email, WhatsApp message, or follow-up call.

## 3. Features (most important first)

1. Trust Check – Analyse sender details, company credibility, and payment requests.
2. Career Value Check – Evaluate internship relevance, skills, and certificate value for placements.
3. Experience Check – Look for genuine student experiences and benefits.

## 4. The story of use

1. Arun gets an internship email and later a call asking him to pay ₹2,000 urgently.
2. He opens InternCheck and pastes the sender's email address, form link, or call/message details (or uploads screenshots).
3. InternCheck checks the details and gives him a risk score (High Risk, Medium Risk, or Low Risk) and explains why.

## 5. What the app remembers

His past records of scam and checked internships in a table (up to 50 records maximum), so he can ignore follow-ups or return to add more details later.
Each record has:
- Sender's email address
- Email address he received it on
- Phone number (if included)
- Organisation details (like name or address)
- Person who spoke with him
- Risk prediction and why it was flagged

## 6. Checks

**Check 1: High Risk scam check**
- Start: Empty app. Enter an odd-looking sender email with numbers that does not belong to any company, and a ₹2,000 urgent fee.
- Do: Tap Check.
- See: The app shows High Risk, warns him to verify with college tutors or seniors, and highlights the suspicious parts.

**Check 2: Low Risk verified company check**
- Start: Empty app. Enter a verified company email and company details with no fee.
- Do: Tap Check.
- See: The app shows Low Risk, says it is from a trusted source (`<company_name>`), and shows the details that confirm it is legitimate.

**Check 3: Saved records table and details**
- Start: Empty app. Check and save one internship record.
- Do: Close and reopen the app, then click the saved row in the table.
- See: The table shows the sender's email, the received email, and the risk prediction, and expands to show why it decided so.

**Check 4: Empty box edge case**
- Start: Empty app. Leave the details box empty.
- Do: Tap Check.
- See: A friendly message appears over the box saying he must include the details first to check it.

## 7. Edge cases

- If the box is empty and he taps Check, show a friendly message over the box saying he must include the details first to check it.
- If the fee amount is 0, still verify the sender's address first; an unverified email is still a risk because they may ask for money later.
- The fee tab includes a "not included" option, and he can return to the same record later to add fee details after the initial check.
- He can check only one record at a time, and the app stores a maximum of 50 records in history.

## 8. Look and feel

lightweight, simple, navigable

## 9. Not doing

- No sharing of any information about the user's email address.
- No login.
- Nothing other than flagging the record in High Risk, Medium Risk, or Low Risk.

## 10. Later

- Tutor Check – Evaluate the potential tutors and teaching team.

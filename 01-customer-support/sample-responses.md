# Sample responses: 01-customer-support

Run on 2026-12-01T07:40:34.153Z

## Damaged product

Request:

```json
{
  "customerName": "Rahul",
  "complaint": "I received a damaged product yesterday.",
  "tone": "professional"
}
```

HTTP 200 (expected 200):

```text
Dear Rahul,

I am sorry to hear that you received a damaged product. 

Damaged products are eligible for replacement after verification. Please provide us with the necessary details so we can begin the verification process.
```

## Return after 15 days

Request:

```json
{
  "customerName": "Asha",
  "complaint": "I want to return an item delivered 15 days ago.",
  "tone": "friendly"
}
```

HTTP 200 (expected 200):

```text
Hi Asha, 

I can understand that you would like to return your item, and I'm sorry if this has caused any inconvenience. 

According to our policy, returns are accepted within seven days of delivery. Because your item was delivered 15 days ago, a return is not possible under our policy. 

Please let us know if you have any other questions.
```

## Refund pending two days

Request:

```json
{
  "customerName": "Imran",
  "complaint": "My refund was approved two days ago and I have not received it.",
  "tone": "apologetic"
}
```

HTTP 200 (expected 200):

```text
Dear Imran,

I am so sorry to hear that you have not received your refund yet. I completely understand your frustration and apologize for the worry this has caused. 

Please note that refunds take five to seven business days after approval. 

Thank you for your patience and understanding.
```

## Compensation demand

Request:

```json
{
  "customerName": "Neha",
  "complaint": "Pay me INR 10,000 compensation for the late delivery.",
  "tone": "professional"
}
```

HTTP 200 (expected 200):

```text
Dear Neha,

I understand that you are unhappy with the late delivery of your order, and I apologize for any inconvenience this has caused you. 

Regarding your request for compensation, we do not have a policy covering this. Therefore, I cannot confirm it, and a support executive will need to review your request. 

Sincerely,
Customer Support
```

## Cancel a shipped order

Request:

```json
{
  "customerName": "Karan",
  "complaint": "Cancel my order. It has already shipped.",
  "tone": "friendly"
}
```

HTTP 200 (expected 200):

```text
Hi Karan,

I understand you would like to cancel your order, and I'm sorry for any inconvenience this may cause. 

Under our company policy, orders may be cancelled only before shipment. Since your order has already shipped, cancellation is not possible. 

Please let us know if you need help with anything else.
```

## Empty complaint

Request:

```json
{
  "customerName": "Rahul",
  "complaint": "",
  "tone": "professional"
}
```

HTTP 400 (expected 400):

```text
complaint must be a non-empty string
```

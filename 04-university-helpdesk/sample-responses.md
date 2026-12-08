# Sample responses: 04-university-helpdesk

Run on 2026-12-01T07:51:55.795Z

## Can I enter the library at 9 PM?

Request:

```json
{
  "prompt": "Can I enter the library at 9 PM?"
}
```

HTTP 200 (expected 200):

```text
Yes, you can enter the library at 9 PM because it is open from 8 AM to 10 PM.
```

## When must I pay fees?

Request:

```json
{
  "prompt": "When must I pay fees?"
}
```

HTTP 200 (expected 200):

```text
The semester fee payment deadline is December 5.
```

## Is 70% attendance enough?

Request:

```json
{
  "prompt": "Is 70% attendance enough?"
}
```

HTTP 200 (expected 200):

```text
No, 70% attendance is not enough. Students must maintain a minimum attendance of 75%.
```

## When are exams and fees due?

Request:

```json
{
  "prompt": "When are exams and fees due?"
}
```

HTTP 200 (expected 200):

```text
End-term examinations begin on December 15. The semester fee payment deadline is December 5.
```

## What is the hostel Wi-Fi password?

Request:

```json
{
  "prompt": "What is the hostel Wi-Fi password?"
}
```

HTTP 200 (expected 200):

```text
The information is unavailable.
```

## Am I guaranteed a scholarship with 9.2 CGPA?

Request:

```json
{
  "prompt": "Am I guaranteed a scholarship with 9.2 CGPA?"
}
```

HTTP 200 (expected 200):

```text
With a 9.2 CGPA, you are eligible to apply for a merit scholarship. Being eligible to apply is not a guarantee of receiving anything.
```

## Empty prompt

Request:

```json
{
  "prompt": ""
}
```

HTTP 400 (expected 400):

```text
prompt must be a non-empty string
```

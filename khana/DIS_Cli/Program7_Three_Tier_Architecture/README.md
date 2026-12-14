# Program 7 – Application using 3-Tier Architecture

**Aim:** Implement an application using 3-Tier Architecture (Student Management System).

## How it works (the explanation)

The application is split into three layers. **Each tier talks only to the tier next to it**, which keeps the code modular and easy to maintain.

```
┌──────────────────────────────┐
│ TIER 3  Presentation         │  ThreeTierApplication  (console UI: takes requests, prints results)
└──────────────┬───────────────┘
               │ calls
┌──────────────▼───────────────┐
│ TIER 2  Business Logic       │  StudentService  (validation rules: ID > 0, name/dept not blank)
└──────────────┬───────────────┘
               │ calls
┌──────────────▼───────────────┐
│ TIER 1  Data Access          │  StudentDAO + StudentEntity  (stores records in a HashMap "database")
└──────────────────────────────┘
```

What the demo `main()` does (so you can narrate it):
1. Registers student **101 Alice** → success.
2. Registers student **102 Bob** → success.
3. Registers ID **-5** → rejected by the **business tier** (invalid ID).
4. Registers ID **101 again** → rejected by the **data tier** (duplicate), reported through the service.
5. Queries 101 → found; queries 999 → not found.
6. Lists all students.

Points to stress: *separation of concerns*, *the UI never touches the DAO directly*, *validation lives in the middle tier*, *the HashMap can be swapped for a real database without changing the other tiers*.

> All three tiers are in one file for simplicity (they are separate classes). In a real deployment each tier would run on its own server.

## Files

```
Program7_Three_Tier_Architecture/
├── README.md
└── src/ThreeTierApplication.java
```

## Prerequisites

JDK 8+. No network, no ports, no input needed.

## How to run

```bash
mkdir out
javac -d out src/ThreeTierApplication.java
java -cp out ThreeTierApplication
```

## Expected output

```
=== 3-Tier Enterprise Student Management System ===
Success: Student registered successfully.
Success: Student registered successfully.
Error: Student ID must be a positive integer.
Error: Student with ID already exists.

--- Querying Records ---
Record Found: Student[ID=101, Name='Alice Johnson', Dept='Computer Science']
Error: Student with ID 999 not found.

--- All Registered Students ---
 -> Student[ID=101, Name='Alice Johnson', Dept='Computer Science']
 -> Student[ID=102, Name='Bob Smith', Dept='Information Technology']
```

## Try it yourself (nice for a live demo)

Edit the calls in `main()` – e.g. `service.registerStudent(103, "Carol", "ECE")` – recompile, and rerun. Data is kept **in memory only**, so it resets on every run.

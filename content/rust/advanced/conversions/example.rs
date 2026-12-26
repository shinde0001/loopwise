use std::num::ParseIntError;

struct Cents(u32);

struct Seats(u8);

enum BookingError {
    NotANumber(ParseIntError),
    TooMany(i32),
}

impl From<u32> for Cents {
    fn from(n: u32) -> Cents {
        Cents(n)
    }
}

impl TryFrom<i32> for Seats {
    type Error = BookingError;

    fn try_from(n: i32) -> Result<Seats, BookingError> {
        if (0..=200).contains(&n) {
            Ok(Seats(n as u8))
        } else {
            Err(BookingError::TooMany(n))
        }
    }
}

impl From<ParseIntError> for BookingError {
    fn from(e: ParseIntError) -> BookingError {
        BookingError::NotANumber(e)
    }
}

impl std::fmt::Display for BookingError {
    fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result {
        match self {
            BookingError::NotANumber(e) => write!(f, "not a number: {}", e),
            BookingError::TooMany(n) => write!(f, "{} is too many", n),
        }
    }
}

fn seats(text: &str) -> Result<Seats, BookingError> {
    let n: i32 = text.trim().parse()?;
    Seats::try_from(n)
}

fn report(text: &str) {
    match seats(text) {
        Ok(seats) => println!("{} seats", seats.0),
        Err(e) => println!("error: {}", e),
    }
}

fn main() {
    let fare: Cents = 450.into();
    println!("{} {}", fare.0, Cents::from(300).0);
    report("80");
    report("300");
    report("many");
}

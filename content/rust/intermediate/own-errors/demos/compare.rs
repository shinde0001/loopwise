#[derive(Debug, PartialEq)]
enum SeatError {
    Empty,
    TooMany(u32),
}

fn seats(n: u32) -> Result<u32, SeatError> {
    if n == 0 {
        Err(SeatError::Empty)
    } else if n > 400 {
        Err(SeatError::TooMany(n))
    } else {
        Ok(n)
    }
}

fn main() {
    println!("{}", seats(0) == Err(SeatError::Empty));
    println!("{}", seats(500) == Err(SeatError::TooMany(500)));
    println!("{}", seats(40) == Ok(40));
    println!("{:?}", seats(401));
}

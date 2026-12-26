enum BookingError {
    NotANumber,
}

fn seats(text: &str) -> Result<u32, BookingError> {
    let n = text.trim().parse::<u32>()?;
    Ok(n)
}

fn main() {
    match seats("12") {
        Ok(n) => println!("{}", n),
        Err(BookingError::NotANumber) => println!("not a number"),
    }
}

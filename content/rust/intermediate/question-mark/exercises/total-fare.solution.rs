use std::io;
use std::num::ParseIntError;

fn total(adults: &str, children: &str) -> Result<u32, ParseIntError> {
    let a: u32 = adults.parse()?;
    let c: u32 = children.parse()?;
    Ok(a * 450 + c * 250)
}

fn main() {
    let adults = read_line();
    let children = read_line();
    match total(&adults, &children) {
        Ok(cents) => println!("Total: {} cents", cents),
        Err(e) => println!("Error: {}", e),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

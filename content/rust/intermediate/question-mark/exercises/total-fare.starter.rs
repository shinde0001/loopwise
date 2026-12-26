use std::io;
use std::num::ParseIntError;

fn total(adults: &str, children: &str) -> Result<u32, ParseIntError> {
    let parsed_a: Result<u32, ParseIntError> = adults.parse();
    let a = match parsed_a {
        Ok(n) => n,
        Err(e) => return Err(e),
    };
    let parsed_c: Result<u32, ParseIntError> = children.parse();
    let c = match parsed_c {
        Ok(n) => n,
        Err(e) => return Err(e),
    };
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

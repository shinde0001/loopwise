use std::num::ParseIntError;

fn fare(adults: &str, children: &str) -> Result<u32, ParseIntError> {
    let a: u32 = adults.parse()?;
    let c: u32 = children.parse()?;
    Ok(a * 450 + c * 250)
}

fn main() {
    println!("{:?}", fare("2", "1"));
    println!("{:?}", fare("two", "1"));
    match fare("2", "") {
        Ok(cents) => println!("{} cents", cents),
        Err(e) => println!("Error: {}", e),
    }
}

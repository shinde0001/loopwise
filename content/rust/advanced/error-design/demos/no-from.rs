#[derive(Debug)]
enum FerryError {
    BadNumber,
}

fn parse_capacity(text: &str) -> Result<u32, FerryError> {
    let capacity = text.parse::<u32>()?;
    Ok(capacity)
}

fn main() {
    println!("{:?}", parse_capacity("120"));
}

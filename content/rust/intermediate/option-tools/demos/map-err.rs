use std::num::ParseIntError;

fn to_text(e: ParseIntError) -> String {
    format!("not a number ({})", e)
}

fn people(text: &str) -> Result<u32, String> {
    let n: u32 = text.parse().map_err(to_text)?;
    Ok(n)
}

fn main() {
    println!("{:?}", people("4"));
    println!("{:?}", people("four"));
    let maybe: Option<u32> = "four".parse().ok();
    println!("{:?} {}", maybe, maybe.is_none());
}

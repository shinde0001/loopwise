#[derive(Debug)]
enum FerryError {
    Missing,
    TooBig(u32),
}

fn capacity(text: &str) -> Result<u32, FerryError> {
    if text.is_empty() {
        return Err(FerryError::Missing);
    }
    let n: u32 = text.parse().unwrap_or(0);
    if n > 500 {
        return Err(FerryError::TooBig(n));
    }
    Ok(n)
}

fn main() {
    assert_eq!(capacity("120").unwrap(), 120);
    assert!(matches!(capacity(""), Err(FerryError::Missing)));
    assert!(matches!(capacity("900"), Err(FerryError::TooBig(900))));
    println!("errors: three checks passed");
}

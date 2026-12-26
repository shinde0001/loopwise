fn people(text: &str) -> Result<u32, String> {
    let parsed: Result<u32, _> = text.parse();
    match parsed {
        Ok(n) => Ok(n),
        Err(_) => Err(format!("'{}' is not a number", text)),
    }
}

fn group_fare(adults: &str, children: &str) -> Result<u32, String> {
    let a = match people(adults) {
        Ok(n) => n,
        Err(e) => return Err(e),
    };
    let c = match people(children) {
        Ok(n) => n,
        Err(e) => return Err(e),
    };
    Ok(a * 450 + c * 250)
}

fn main() {
    println!("{:?}", group_fare("2", "3"));
    println!("{:?}", group_fare("2", "x"));
}

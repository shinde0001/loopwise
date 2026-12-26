fn with_card(cents: u32) -> u32 {
    cents * 9 / 10
}

fn main() {
    let found: Option<u32> = Some(450);
    let missing: Option<u32> = None;
    println!("{:?} {:?}", found.map(with_card), missing.map(with_card));
    let good: Result<u32, String> = Ok(600);
    let bad: Result<u32, String> = Err(String::from("no fare"));
    println!("{:?} {:?}", good.map(with_card), bad.map(with_card));
}

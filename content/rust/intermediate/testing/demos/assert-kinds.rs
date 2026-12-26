fn fare(age: u32) -> u32 {
    if age <= 16 { 250 } else { 450 }
}

fn main() {
    assert_eq!(fare(16), 250);
    assert_ne!(fare(16), fare(17));
    assert!(fare(17) > fare(16));
    assert!(fare(0) > 0, "even a baby gets a ticket with a price, got {}", fare(0));
    println!("Four checks passed");
}

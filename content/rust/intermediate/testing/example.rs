fn fare(age: u32) -> u32 {
    if age <= 16 { 250 } else { 450 }
}

fn check_fares() {
    assert_eq!(fare(5), 250);
    assert_eq!(fare(16), 250);
    assert_eq!(fare(17), 450);
    assert!(fare(70) > fare(10), "adults must pay more than children");
}

fn main() {
    check_fares();
    println!("All fare checks passed");
    println!("Age 16 pays {} cents", fare(16));
}

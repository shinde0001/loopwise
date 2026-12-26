fn fare(age: u32) -> u32 {
    if age < 16 { 250 } else { 450 }
}

fn main() {
    println!("Age 10: {}", fare(10));
    println!("Age 15: {}", fare(15));
    println!("Age 40: {}", fare(40));
}

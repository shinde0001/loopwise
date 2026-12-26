fn fare(age: u32) -> u32 {
    if age <= 12 {
        150
    } else {
        300
    }
}

fn main() {
    assert_eq!(fare(30), 300);
    assert_eq!(fare(12), 300, "a twelve-year-old pays the full fare");
    println!("all fares are right");
}

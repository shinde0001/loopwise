fn advice(wind: u32, late: Option<u32>) -> String {
    match (wind, late) {
        (40.., _) => String::from("stay in port"),
        (_, Some(m)) if m > 30 => format!("call the next port, {} minutes late", m),
        (w @ 25..=39, _) => format!("sail slowly, wind {}", w),
        _ => String::from("sail"),
    }
}

fn main() {
    println!("{}", advice(45, None));
    println!("{}", advice(10, Some(35)));
    println!("{}", advice(30, Some(5)));
    println!("{}", advice(12, None));
}

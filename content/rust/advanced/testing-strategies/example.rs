fn fare(age: u32, bags: u32) -> u32 {
    let base = if age < 12 {
        150
    } else if age >= 65 {
        200
    } else {
        300
    };
    base + 50 * bags.saturating_sub(1)
}

fn check(name: &str, got: u32, want: u32) -> bool {
    if got == want {
        println!("ok   {}", name);
        true
    } else {
        println!("FAIL {}: wanted {}, got {}", name, want, got);
        false
    }
}

fn main() {
    let cases = [
        ("adult, no bags", 30, 0, 300),
        ("child", 11, 0, 150),
        ("senior", 65, 0, 200),
        ("first bag is free", 30, 1, 300),
        ("two bags", 30, 2, 350),
        ("the day they turn 12", 12, 0, 300),
    ];
    let mut failed = 0;
    for (name, age, bags, want) in cases {
        if !check(name, fare(age, bags), want) {
            failed += 1;
        }
    }
    println!("{} of {} failed", failed, cases.len());
}

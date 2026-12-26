use std::io;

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

fn main() {
    let count: usize = read_line().parse().unwrap();
    let mut passed = 0;
    for number in 1..=count {
        let line = read_line();
        let parts: Vec<u32> = line.split(',').map(|p| p.parse().unwrap()).collect();
        let got = fare(parts[0], parts[1]);
        if got == parts[2] {
            println!("ok {}", number);
            passed += 1;
        } else {
            println!("FAIL {}: wanted {}, got {}", number, parts[2], got);
        }
    }
    println!("{} of {} passed", passed, count);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

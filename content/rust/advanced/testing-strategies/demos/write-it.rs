fn late_fee(minutes: u32) -> u32 {
    if minutes <= 15 {
        0
    } else {
        (minutes - 15) * 10
    }
}

fn main() {
    let cases = [(0, 0), (15, 0), (16, 10), (60, 450)];
    let mut failed = 0;
    for (minutes, want) in cases {
        let got = late_fee(minutes);
        if got == want {
            println!("ok   {} minutes", minutes);
        } else {
            println!("FAIL {} minutes: wanted {}, got {}", minutes, want, got);
            failed += 1;
        }
    }
    println!("{} failed", failed);
}

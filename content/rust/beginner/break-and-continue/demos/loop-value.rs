fn main() {
    let mut wind = 64;
    let mut hour = 6;
    let sail_at = loop {
        if wind < 50 {
            break hour;
        }
        wind -= 5;
        hour += 1;
    };
    println!("First ferry at {}:00", sail_at);
}

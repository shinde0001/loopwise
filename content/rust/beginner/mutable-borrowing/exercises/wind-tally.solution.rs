use std::io;

fn main() {
    let mut calm = 0;
    let mut storm = 0;
    // The _ means: this loop does not need the number of the turn.
    for _ in 0..4 {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        let wind: u32 = line.trim().parse().unwrap();
        record(wind, &mut calm, &mut storm);
    }
    println!("Calm: {}", calm);
    println!("Storm: {}", storm);
}

fn record(wind: u32, calm: &mut u32, storm: &mut u32) {
    if wind < 20 {
        *calm += 1;
    } else if wind >= 40 {
        *storm += 1;
    }
}

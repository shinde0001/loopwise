use std::io;

fn main() {
    let mut calm = 0;
    // The _ means: this loop does not need the number of the turn.
    for _ in 0..5 {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        let wind: u32 = line.trim().parse().unwrap();

        if wind < 20 {
            calm += 1;
        }
    }
    println!("Calm hours: {}", calm);
}

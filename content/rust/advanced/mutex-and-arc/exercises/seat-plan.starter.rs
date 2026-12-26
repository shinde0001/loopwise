use std::io;

fn main() {
    let seats: usize = read_line().parse().unwrap();
    let machines: usize = read_line().parse().unwrap();
    let mut plan = vec![false; seats];
    let mut refused = 0;
    for _ in 0..machines {
        for _ in 0..4 {
            match plan.iter().position(|taken| !taken) {
                Some(free) => plan[free] = true,
                None => refused += 1,
            }
        }
    }
    let sold = plan.iter().filter(|taken| **taken).count();
    println!("Sold: {}", sold);
    println!("Refused: {}", refused);
    println!("Free: {}", seats - sold);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

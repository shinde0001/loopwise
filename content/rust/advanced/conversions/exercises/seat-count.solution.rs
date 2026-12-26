use std::io;

struct Seats(u8);

impl TryFrom<i32> for Seats {
    type Error = String;

    fn try_from(n: i32) -> Result<Seats, String> {
        if (0..=200).contains(&n) {
            Ok(Seats(n as u8))
        } else {
            Err(format!("{} is not between 0 and 200", n))
        }
    }
}

fn main() {
    for line in read_lines() {
        match line.parse::<i32>() {
            Ok(n) => match Seats::try_from(n) {
                Ok(seats) => println!("ok: {}", seats.0),
                Err(e) => println!("refused: {}", e),
            },
            Err(_) => println!("not a number: {}", line),
        }
    }
}

fn read_lines() -> Vec<String> {
    let mut first = String::new();
    io::stdin().read_line(&mut first).unwrap();
    let n: usize = first.trim().parse().unwrap();
    let mut lines = Vec::new();
    for _ in 0..n {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        lines.push(String::from(line.trim()));
    }
    lines
}

use std::io;

fn main() {
    let mut hour = 6;
    let sail_at = loop {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        let wind: i32 = line.trim().parse().unwrap();
        if wind < 50 {
            break hour;
        }
        hour += 1;
    };
    let waited = sail_at - 6;
    println!("Sail at {}:00", sail_at);
    println!("Hours waited: {}", waited);
}

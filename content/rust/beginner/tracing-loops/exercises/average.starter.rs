use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let count: i32 = line.trim().parse().unwrap();

    for _ in 1..count {
        let mut total = 0;
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        let people: i32 = line.trim().parse().unwrap();
        total += people;
        println!("Total: {}", total);
    }
}

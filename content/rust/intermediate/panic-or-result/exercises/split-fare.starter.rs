use std::io;

fn share(total: u32, people: u32) -> (u32, u32) {
    (total / people, total % people)
}

fn main() {
    loop {
        let line = read_line();
        if line == "end" {
            break;
        }
        let parts: Vec<&str> = line.split(' ').collect();
        let total: u32 = parts[0].parse().unwrap();
        let people: u32 = parts[1].parse().unwrap();
        let (each, rest) = share(total, people);
        println!("Each pays {}, {} cents left over", each, rest);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let mut words = text.split_whitespace();
    let n: usize = words.next().unwrap().parse().unwrap();
    let parts: usize = words.next().unwrap().parse().unwrap();

    for part in 0..parts {
        let mut line = format!("Test {}:", part);
        for i in 0..n {
            if i % parts == part {
                line.push_str(&format!(" {}", i));
            }
        }
        println!("{}", line);
    }
}

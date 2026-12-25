use std::io;

fn main() {
    let adult = 400;
    let child = 150;

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let most: i32 = line.trim().parse().unwrap();

    for adults in 1..=most {
        print!("Adults {}:", adults);
        for children in 0..=most {
            print!(" {}", adults * adult + children * child);
        }
        println!();
    }
}

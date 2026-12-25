use std::io;

fn main() {
    let fares = vec![450, 250, 900];

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let rise: u32 = line.trim().parse().unwrap();

    println!("Rise: {}", rise);
    println!("{:?}", fares);
}

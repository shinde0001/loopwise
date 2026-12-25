use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let wind: i32 = line.trim().parse().unwrap();
    let mut answer = String::new();
    io::stdin().read_line(&mut answer).unwrap();
    let fog = answer.trim() == "yes";

    let light = "green";
    println!("Wind {}, fog {}", wind, fog);
    println!("Light: {}", light);
}

use std::io;

fn main() {
    let numbers: Vec<f32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let (weight, bias) = (numbers[0], numbers[1]);

    let quiet = weight * 1.0 + bias - 3.0;
    let busy = weight * 4.0 + bias - 9.0;

    if (busy - quiet).abs() < 0.001 {
        if quiet.abs() < 0.001 {
            println!("done");
        } else if quiet < 0.0 {
            println!("bias up");
        } else {
            println!("bias down");
        }
    } else if busy < quiet {
        println!("weight up");
    } else {
        println!("weight down");
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

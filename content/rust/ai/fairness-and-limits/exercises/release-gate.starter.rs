use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let numbers: Vec<u32> = text.split_whitespace().map(|t| t.parse().unwrap()).collect();
    let mut tickets = 0;
    let mut right = 0;
    for pair in numbers.chunks(2) {
        tickets += pair[0];
        right += pair[1];
    }
    if tickets > 0 && 100.0 * right as f32 / tickets as f32 >= 95.0 {
        println!("release");
    } else {
        println!("collect more tickets");
    }
}

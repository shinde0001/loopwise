use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let mut numbers = text.split_whitespace().map(|t| t.parse::<f32>().unwrap());
    let usual = numbers.next().unwrap();
    let spread = numbers.next().unwrap();
    let days: Vec<f32> = numbers.collect();
    if days.is_empty() {
        println!("no days");
        return;
    }
    let moved = (days.iter().sum::<f32>() / days.len() as f32 - usual).abs() / spread;
    println!("moved {:.2}, {}", moved, if moved > 1.0 { "strange" } else { "usual" });
}

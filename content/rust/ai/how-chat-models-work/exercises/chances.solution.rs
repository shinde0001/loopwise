use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let mut numbers = text.split_whitespace().map(|t| t.parse::<f32>().unwrap());
    let n = numbers.next().unwrap() as usize;
    let scores: Vec<f32> = numbers.take(n).collect();

    let biggest = scores.iter().cloned().fold(f32::MIN, f32::max);
    let e: Vec<f32> = scores.iter().map(|s| (s - biggest).exp()).collect();
    let total: f32 = e.iter().sum();
    for x in &e {
        println!("{:.2}", x / total);
    }
}

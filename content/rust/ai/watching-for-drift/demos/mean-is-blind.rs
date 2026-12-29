fn show(name: &str, values: &[f32]) {
    let n = values.len() as f32;
    let mean = values.iter().sum::<f32>() / n;
    let sum: f32 = values.iter().map(|v| (v - mean) * (v - mean)).sum();
    println!("{} mean {:.0}, spread {:.0}", name, mean, (sum / n).sqrt());
}

fn main() {
    show("training:", &[240.0, 260.0, 240.0, 260.0]);
    show("now:     ", &[100.0, 400.0, 100.0, 400.0]);
}

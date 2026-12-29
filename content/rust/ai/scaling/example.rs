struct Scaler {
    mean: f64,
    spread: f64,
}

fn fit(values: &[f64]) -> Scaler {
    let n = values.len() as f64;
    let mean = values.iter().sum::<f64>() / n;
    let squares: f64 = values.iter().map(|v| (v - mean) * (v - mean)).sum();
    Scaler { mean, spread: (squares / n).sqrt() }
}

fn scale(s: &Scaler, value: f64) -> f64 {
    (value - s.mean) / s.spread
}

fn main() {
    let minutes = [28.0, 32.0, 28.0, 32.0];
    let passengers = [1000.0, 3000.0, 3000.0, 1000.0];
    let m = fit(&minutes);
    let p = fit(&passengers);
    println!("minutes:    mean {:.1} spread {:.1}", m.mean, m.spread);
    println!("passengers: mean {:.1} spread {:.1}", p.mean, p.spread);
    for i in 0..minutes.len() {
        println!("train {:>5.1} {:>5.1}", scale(&m, minutes[i]), scale(&p, passengers[i]));
    }
    println!("fresh {:>5.1} {:>5.1}", scale(&m, 36.0), scale(&p, 2500.0));
}

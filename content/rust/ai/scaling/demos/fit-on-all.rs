fn mean(v: &[f64]) -> f64 {
    v.iter().sum::<f64>() / v.len() as f64
}

fn main() {
    let train = vec![28.0, 32.0, 28.0, 32.0];
    let test = vec![40.0, 44.0];
    let mut all = train.clone();
    all.extend(&test);
    println!("mean of the training data: {}", mean(&train));
    println!("mean of training and test: {}", mean(&all));
}

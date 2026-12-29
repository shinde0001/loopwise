fn main() {
    let x: Vec<Vec<f64>> = vec![
        vec![0.72, 0.0, 1.0],
        vec![0.35, 0.0, 0.0],
        vec![0.58, 1.0, 0.0],
    ];
    let y: Vec<u8> = vec![1, 0, 0];
    println!("examples: {}", x.len());
    println!("features in each: {}", x[0].len());
    println!("labels: {}", y.len());
    for (row, label) in x.iter().zip(y.iter()) {
        println!("{:?} -> {}", row, label);
    }
}

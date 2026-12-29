fn accuracy(y: &[u8], p: &[u8]) -> f64 {
    let right = y.iter().zip(p).filter(|(a, b)| a == b).count();
    right as f64 / y.len() as f64
}

fn faults_found(y: &[u8], p: &[u8]) -> usize {
    y.iter().zip(p).filter(|(&a, &b)| a == 1 && b == 1).count()
}

fn main() {
    let mut booked: Vec<f64> = (0..100).map(|i| 29.0 + (i % 3) as f64).collect();
    let mut y = vec![0u8; 100];
    let lazy = vec![0u8; 100];
    booked[40] = 95.0;
    booked[41] = 98.0;
    y[40] = 1;
    y[41] = 1;
    booked[70] = 70.0;
    booked[71] = 72.0;
    booked[72] = 71.0;
    let rule: Vec<u8> = booked.iter().map(|&b| if b > 65.0 { 1 } else { 0 }).collect();
    println!("lazy: accuracy {:.2}, full sailings found {} of 2", accuracy(&y, &lazy), faults_found(&y, &lazy));
    println!("rule: accuracy {:.2}, full sailings found {} of 2", accuracy(&y, &rule), faults_found(&y, &rule));
}

fn main() {
    let sailings = [(72, true), (35, false), (58, false), (81, true)];
    let mut x: Vec<Vec<f64>> = Vec::new();
    let mut y: Vec<u8> = Vec::new();
    for (booked, weekend) in sailings {
        x.push(vec![booked as f64 / 100.0, if weekend { 1.0 } else { 0.0 }]);
        y.push(u8::from(booked >= 70));
    }
    for i in 0..x.len() {
        println!("x = {:?}, y = {}", x[i], y[i]);
    }
}

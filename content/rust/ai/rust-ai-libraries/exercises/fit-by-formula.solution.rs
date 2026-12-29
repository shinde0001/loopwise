use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let numbers: Vec<f32> = text.split_whitespace().map(|t| t.parse().unwrap()).collect();
    let xs: Vec<f32> = numbers.chunks(2).map(|p| p[0]).collect();
    let ys: Vec<f32> = numbers.chunks(2).map(|p| p[1]).collect();
    if xs.len() < 2 {
        println!("cannot fit");
        return;
    }
    let n = xs.len() as f32;
    let mean_x = xs.iter().sum::<f32>() / n;
    let mean_y = ys.iter().sum::<f32>() / n;
    let mut top = 0.0;
    let mut bottom = 0.0;
    for (x, y) in xs.iter().zip(&ys) {
        top += (x - mean_x) * (y - mean_y);
        bottom += (x - mean_x) * (x - mean_x);
    }
    if bottom == 0.0 {
        println!("cannot fit");
        return;
    }
    let weight = top / bottom;
    let bias = mean_y - weight * mean_x;
    println!("weight {:.2}, bias {:.2}", weight, bias);
}

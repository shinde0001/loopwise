use std::io::Read;

fn mat_vec(a: &[Vec<f32>], x: &[f32]) -> Vec<f32> {
    a.iter().map(|row| row.iter().zip(x).map(|(w, v)| w * v).sum()).collect()
}

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let mut numbers = text.split_whitespace().map(|t| t.parse::<f32>().unwrap());
    let rows = numbers.next().unwrap() as usize;
    let cols = numbers.next().unwrap() as usize;
    let mut a = Vec::new();
    for _ in 0..rows {
        let row: Vec<f32> = numbers.by_ref().take(cols).collect();
        a.push(row);
    }
    let x: Vec<f32> = numbers.collect();
    if x.len() != cols {
        println!("shapes do not fit: {} columns, {} values", cols, x.len());
        return;
    }
    for v in mat_vec(&a, &x) {
        println!("{:.1}", v);
    }
}

fn mean(values: &[u32]) -> f64 {
    values.iter().sum::<u32>() as f64 / values.len() as f64
}

fn main() {
    let window = [1, 2, 2, 3, 1, 2, 2, 1];
    let app = [5, 4, 6, 3, 5, 4, 6, 5];
    let mut everyone: Vec<u32> = window.to_vec();
    everyone.extend_from_slice(&app);

    println!("window only: {:.2} tickets per booking", mean(&window));
    println!("app only: {:.2} tickets per booking", mean(&app));
    println!("everyone: {:.2} tickets per booking", mean(&everyone));
}

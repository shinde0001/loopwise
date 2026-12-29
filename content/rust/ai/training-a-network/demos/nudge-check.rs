fn sigmoid(z: f64) -> f64 {
    1.0 / (1.0 + (-z).exp())
}

fn loss_of(hidden_weight: f64) -> f64 {
    let hidden = sigmoid(hidden_weight * 1.0);
    let p0 = sigmoid(2.0 * hidden - 1.0);
    let p1 = sigmoid(-1.0 * hidden + 0.5);
    ((p0 - 1.0).powi(2) + (p1 - 0.0).powi(2)) / 2.0
}

fn main() {
    let nudge = 0.0001;
    let by_nudge = (loss_of(0.0 + nudge) - loss_of(0.0)) / nudge;
    println!("slope by nudging:    {:.3}", by_nudge);
    println!("slope by the blame:  {:.3}", -0.09375);
}

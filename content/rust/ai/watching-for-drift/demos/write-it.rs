const WINDOW: usize = 4;

fn main() {
    let usual = 250.0_f32;
    let spread = 20.0_f32;
    let limit = 1.0_f32;
    let days = [245.0_f32, 260.0, 390.0, 240.0, 255.0, 270.0, 275.0, 285.0, 290.0, 300.0];
    let mut last = [0.0_f32; WINDOW];
    let mut sum = 0.0_f32;

    for (i, day) in days.iter().enumerate() {
        sum -= last[i % WINDOW];
        last[i % WINDOW] = *day;
        sum += day;
        if i + 1 < WINDOW {
            continue;
        }
        let mean = sum / WINDOW as f32;
        let moved = (mean - usual).abs() / spread;
        let note = if moved > limit { "  strange" } else { "" };
        println!("day {:2}: mean of the last {} is {:.2}, moved {:.2}{}", i + 1, WINDOW, mean, moved, note);
    }
}

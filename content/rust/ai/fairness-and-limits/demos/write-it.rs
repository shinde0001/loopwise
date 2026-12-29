struct Group {
    name: &'static str,
    slips: u32,
    right: u32,
}

fn main() {
    let groups = [
        Group { name: "Ash Bay", slips: 400, right: 392 },
        Group { name: "Old Mill", slips: 80, right: 76 },
        Group { name: "Reed Point", slips: 20, right: 14 },
    ];
    let mut slips = 0;
    let mut right = 0;
    let mut best = 0.0_f32;
    let mut worst = 100.0_f32;
    for g in &groups {
        let percent = 100.0 * g.right as f32 / g.slips as f32;
        println!("{:<11} {:5.1} percent of {}", g.name, percent, g.slips);
        slips += g.slips;
        right += g.right;
        best = best.max(percent);
        worst = worst.min(percent);
    }
    println!("{:<11} {:5.1} percent of {}", "together", 100.0 * right as f32 / slips as f32, slips);
    println!("gap between the groups: {:.1} points", best - worst);
}

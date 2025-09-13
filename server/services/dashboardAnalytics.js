import { DataService } from "./dataService.js";

export class DashboardAnalytics {
  constructor() {
    this.dataService = new DataService();
  }

  async getCompleteDashboard(allowedCategories = []) {
    const data = {};

    if (allowedCategories.includes("transactions")) {
      data.monthlySpending = await this.getMonthlySpending(allowedCategories);
      data.spendingCategories = await this.getSpendingByCategory(
        allowedCategories
      );
    }

    if (
      allowedCategories.includes("assets") ||
      allowedCategories.includes("liabilities")
    ) {
      data.assetLiability = await this.getAssetLiabilityBreakdown(
        allowedCategories
      );
      data.netWorth = await this.getNetWorthTimeline(allowedCategories);
    }

    if (allowedCategories.includes("epf")) {
      data.epfContributions = await this.getEPFContributions(allowedCategories);
    }

    if (allowedCategories.includes("credit-score")) {
      data.creditScore = await this.getCreditScoreHistory(allowedCategories);
    }

    return {
      summary: {
        totalCategories: allowedCategories.length,
        dataAvailable: Object.keys(data).length > 0,
        lastUpdated: new Date().toISOString(),
      },
      ...data,
    };
  }

  async getMonthlySpending(allowedCategories = []) {
    if (!allowedCategories.includes("transactions")) {
      return { data: [], message: "Transaction data not available" };
    }

    const transactions = await this.dataService.getTransactions();
    const monthlyData = {};

    transactions.forEach((transaction) => {
      if (transaction.amount < 0) {
        // Only expenses
        const month = new Date(transaction.date).toISOString().slice(0, 7);
        monthlyData[month] =
          (monthlyData[month] || 0) + Math.abs(transaction.amount);
      }
    });

    const chartData = {
      labels: Object.keys(monthlyData).sort(),
      datasets: [
        {
          label: "Monthly Spending",
          data: Object.keys(monthlyData)
            .sort()
            .map((month) => monthlyData[month]),
          borderColor: "rgb(75, 192, 192)",
          backgroundColor: "rgba(75, 192, 192, 0.2)",
          tension: 0.1,
        },
      ],
    };

    return {
      chartType: "line",
      data: chartData,
      metadata: {
        totalMonths: Object.keys(monthlyData).length,
        averageSpending:
          Object.values(monthlyData).reduce((a, b) => a + b, 0) /
          Object.keys(monthlyData).length,
        highestMonth: Math.max(...Object.values(monthlyData)),
        lowestMonth: Math.min(...Object.values(monthlyData)),
      },
    };
  }

  async getAssetLiabilityBreakdown(allowedCategories = []) {
    const data = { assets: 0, liabilities: 0 };

    if (allowedCategories.includes("assets")) {
      const assets = await this.dataService.getAssets();
      data.assets = assets.reduce((sum, asset) => sum + asset.currentValue, 0);
    }

    if (allowedCategories.includes("liabilities")) {
      const liabilities = await this.dataService.getLiabilities();
      data.liabilities = liabilities.reduce(
        (sum, liability) => sum + liability.currentBalance,
        0
      );
    }

    const chartData = {
      labels: ["Assets", "Liabilities"],
      datasets: [
        {
          data: [data.assets, data.liabilities],
          backgroundColor: ["#36A2EB", "#FF6384"],
          borderWidth: 1,
        },
      ],
    };

    return {
      chartType: "bar",
      data: chartData,
      metadata: {
        netWorth: data.assets - data.liabilities,
        assetLiabilityRatio:
          data.liabilities > 0
            ? (data.assets / data.liabilities).toFixed(2)
            : "N/A",
        totalAssets: data.assets,
        totalLiabilities: data.liabilities,
      },
    };
  }

  async getEPFContributions(allowedCategories = []) {
    if (!allowedCategories.includes("epf")) {
      return { data: [], message: "EPF data not available" };
    }

    const epfData = await this.dataService.getEPF();
    const monthlyContributions = {};

    // Generate 12 months of mock EPF data
    for (let i = 11; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const month = date.toISOString().slice(0, 7);
      monthlyContributions[month] = {
        employee: Math.floor(Math.random() * 500) + 1000,
        employer: Math.floor(Math.random() * 500) + 1000,
      };
    }

    const chartData = {
      labels: Object.keys(monthlyContributions),
      datasets: [
        {
          label: "Employee Contribution",
          data: Object.values(monthlyContributions).map((m) => m.employee),
          backgroundColor: "rgba(54, 162, 235, 0.8)",
        },
        {
          label: "Employer Contribution",
          data: Object.values(monthlyContributions).map((m) => m.employer),
          backgroundColor: "rgba(255, 99, 132, 0.8)",
        },
      ],
    };

    return {
      chartType: "bar",
      data: chartData,
      metadata: {
        totalContributions: Object.values(monthlyContributions).reduce(
          (sum, m) => sum + m.employee + m.employer,
          0
        ),
        averageMonthly:
          Object.values(monthlyContributions).reduce(
            (sum, m) => sum + m.employee + m.employer,
            0
          ) / 12,
        currentBalance: epfData.currentBalance || 0,
      },
    };
  }

  async getCreditScoreHistory(allowedCategories = []) {
    if (!allowedCategories.includes("credit-score")) {
      return { data: [], message: "Credit score data not available" };
    }

    const creditData = await this.dataService.getCreditScore();
    const history = {};

    // Generate 12 months of credit score history
    for (let i = 11; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const month = date.toISOString().slice(0, 7);
      const baseScore = creditData.score || 750;
      history[month] = Math.max(
        300,
        Math.min(850, baseScore + Math.floor(Math.random() * 40) - 20)
      );
    }

    const chartData = {
      labels: Object.keys(history),
      datasets: [
        {
          label: "Credit Score",
          data: Object.values(history),
          borderColor: "rgb(255, 206, 86)",
          backgroundColor: "rgba(255, 206, 86, 0.2)",
          tension: 0.1,
          fill: true,
        },
      ],
    };

    return {
      chartType: "line",
      data: chartData,
      metadata: {
        currentScore: Object.values(history)[Object.values(history).length - 1],
        highestScore: Math.max(...Object.values(history)),
        lowestScore: Math.min(...Object.values(history)),
        trend:
          Object.values(history)[Object.values(history).length - 1] >
          Object.values(history)[0]
            ? "improving"
            : "declining",
      },
    };
  }

  async getNetWorthTimeline(allowedCategories = []) {
    const hasAssets = allowedCategories.includes("assets");
    const hasLiabilities = allowedCategories.includes("liabilities");

    if (!hasAssets && !hasLiabilities) {
      return { data: [], message: "Asset and liability data not available" };
    }

    const timeline = {};

    // Generate 12 months of net worth data
    for (let i = 11; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const month = date.toISOString().slice(0, 7);

      let assets = 0;
      let liabilities = 0;

      if (hasAssets) {
        assets = Math.floor(Math.random() * 50000) + 100000;
      }

      if (hasLiabilities) {
        liabilities = Math.floor(Math.random() * 20000) + 30000;
      }

      timeline[month] = assets - liabilities;
    }

    const chartData = {
      labels: Object.keys(timeline),
      datasets: [
        {
          label: "Net Worth",
          data: Object.values(timeline),
          borderColor: "rgb(75, 192, 192)",
          backgroundColor: "rgba(75, 192, 192, 0.2)",
          tension: 0.1,
          fill: true,
        },
      ],
    };

    return {
      chartType: "line",
      data: chartData,
      metadata: {
        currentNetWorth:
          Object.values(timeline)[Object.values(timeline).length - 1],
        highestNetWorth: Math.max(...Object.values(timeline)),
        lowestNetWorth: Math.min(...Object.values(timeline)),
        growth:
          Object.values(timeline)[Object.values(timeline).length - 1] -
          Object.values(timeline)[0],
      },
    };
  }

  async getSpendingByCategory(allowedCategories = []) {
    if (!allowedCategories.includes("transactions")) {
      return { data: [], message: "Transaction data not available" };
    }

    const transactions = await this.dataService.getTransactions();
    const categorySpending = {};

    transactions.forEach((transaction) => {
      if (transaction.amount < 0) {
        // Only expenses
        const category = transaction.category || "Other";
        categorySpending[category] =
          (categorySpending[category] || 0) + Math.abs(transaction.amount);
      }
    });

    const chartData = {
      labels: Object.keys(categorySpending),
      datasets: [
        {
          data: Object.values(categorySpending),
          backgroundColor: [
            "#FF6384",
            "#36A2EB",
            "#FFCE56",
            "#4BC0C0",
            "#9966FF",
            "#FF9F40",
            "#FF6384",
            "#C9CBCF",
          ],
        },
      ],
    };

    return {
      chartType: "doughnut",
      data: chartData,
      metadata: {
        totalCategories: Object.keys(categorySpending).length,
        totalSpending: Object.values(categorySpending).reduce(
          (a, b) => a + b,
          0
        ),
        topCategory: Object.keys(categorySpending).reduce((a, b) =>
          categorySpending[a] > categorySpending[b] ? a : b
        ),
        averagePerCategory:
          Object.values(categorySpending).reduce((a, b) => a + b, 0) /
          Object.keys(categorySpending).length,
      },
    };
  }
}

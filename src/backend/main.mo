import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";

actor {
  type Instrument = {
    name : Text;
    currentPrice : Float;
    changeValue : Float;
    changePercentage : Float;
  };

  module Instrument {
    public func compare(inst1 : Instrument, inst2 : Instrument) : Order.Order {
      Text.compare(inst1.name, inst2.name);
    };
  };

  type CompanyStats = {
    numberOfClients : Nat;
    yearsOfExperience : Nat;
    assetsUnderManagement : Float;
  };

  let instruments = Map.empty<Text, Instrument>();
  var companyStats : CompanyStats = {
    numberOfClients = 0;
    yearsOfExperience = 0;
    assetsUnderManagement = 0.0;
  };

  // Pre-filled market data (simulated, can be updated)
  let initialMarketData : [Instrument] = [
    { name = "S&P 500"; currentPrice = 4200.0; changeValue = 12.5; changePercentage = 0.3 },
    { name = "NASDAQ"; currentPrice = 13700.0; changeValue = -18.2; changePercentage = -0.13 },
    { name = "DOW"; currentPrice = 34600.0; changeValue = 90.0; changePercentage = 0.26 },
    { name = "FTSE 100"; currentPrice = 7010.0; changeValue = 10.0; changePercentage = 0.14 },
    { name = "EUR/USD"; currentPrice = 1.18; changeValue = 0.003; changePercentage = 0.25 },
    { name = "GBP/USD"; currentPrice = 1.39; changeValue = 0.0015; changePercentage = 0.12 },
    { name = "USD/JPY"; currentPrice = 110.5; changeValue = -0.2; changePercentage = -0.18 },
    { name = "AUD/USD"; currentPrice = 0.74; changeValue = 0.002; changePercentage = 0.27 },
    { name = "Gold"; currentPrice = 1800.0; changeValue = -5.0; changePercentage = -0.28 },
    { name = "Silver"; currentPrice = 25.5; changeValue = 0.1; changePercentage = 0.39 },
    { name = "Oil"; currentPrice = 73.0; changeValue = 0.5; changePercentage = 0.69 },
    { name = "Bitcoin"; currentPrice = 57000.0; changeValue = -1500.0; changePercentage = -2.56 },
  ];

  // Pre-fill instruments in the Map (populate once on canister load)
  for (instrument in initialMarketData.values()) {
    instruments.add(instrument.name, instrument);
  };

  // Set initial company stats
  companyStats := {
    numberOfClients = 10000;
    yearsOfExperience = 15;
    assetsUnderManagement = 500_000_000.0;
  };

  public query ({ caller }) func getMarketData() : async [Instrument] {
    instruments.values().toArray().sort();
  };

  public query ({ caller }) func getCompanyStats() : async CompanyStats {
    companyStats;
  };
};
